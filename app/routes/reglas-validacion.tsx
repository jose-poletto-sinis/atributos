
import React, { useEffect, useState } from 'react';
import { Button, Chip, ChipList } from '@progress/kendo-react-buttons';
import { Outlet, useNavigate, useLocation } from 'react-router';
import { ExcelExport } from '@progress/kendo-react-excel-export';
import { Grid, GridColumn as Column, GridToolbar, GridColumnMenuFilter } from '@progress/kendo-react-grid';
import { filterIcon } from '@progress/kendo-svg-icons';
import type { ChipProps } from '@progress/kendo-react-buttons';
import { getReglasValidacion } from '~/api/cms-api';


const CustomCellAction = (props: any) => {
    const navigate = useNavigate();
    return (
        <td {...props.tdProps}>
            <div style={{ display: "flex", justifyContent: "space-around" }}>
                <Button
                    onClick={() => {
                        const dataItem = props.dataItem;
                        // Crear URL con todos los parámetros de la regla de validación
                        const params = new URLSearchParams({
                            idReglaValidacion: dataItem.idReglaValidacion.toString(),
                            nombre: dataItem.nombre || '',
                            strTipoProducto: dataItem.strTipoProducto || '',
                            strGrupoProducto: dataItem.strGrupoProducto || '',
                            strCategoriaProducto: dataItem.strCategoriaProducto || '',
                            strMarcaProducto: dataItem.strMarcaProducto || '',
                            strMotorizacionProducto: dataItem.strMotorizacionProducto || '',
                            strAtributo: dataItem.strAtributo || '',
                            strUniMed: dataItem.strUniMed || '',
                            comentario: dataItem.comentario || ''
                        });
                        navigate(`editar/${dataItem.idReglaValidacion}?${params.toString()}`);
                    }}>
                    Editar
                </Button>
                <Button
                    onClick={() => {
                        const dataItem = props.dataItem;
                        navigate(`eliminar/${dataItem.idReglaValidacion}?nombre=${encodeURIComponent(dataItem.nombre)}`);
                    }}>
                    Eliminar
                </Button>
            </div>
        </td>
    )
};

const cellUnidadMedida = (props: any) => {
    const data = props.dataItem.strUniMed ? [props.dataItem.strUniMed] : [];
    const chipData = data.map((item: any) => { 
        return { label: item, value: "" } 
    });
    return (
        <td {...props.tdProps}>
            <ChipList
                data={chipData}
                selection="none"
                textField='label'
                chip={(props: ChipProps) => <Chip {...props} />}
            />
        </td>
    )
};


interface ReglaValidacion {
    idReglaValidacion?: number;
    nombre?: string;
    strTipoProducto?: string;
    strGrupoProducto?: string;
    strCategoriaProducto?: string;
    strMarcaProducto?: string;
    strMotorizacionProducto?: string;
    strAtributo?: string;
    strUniMed?: string;
    comentario?: string;
}

const TablaReglasValidacion = () => {
    const [data, setData] = useState<ReglaValidacion[]>([]);
    const location = useLocation();
    const navigate = useNavigate();
    const _export = React.useRef<ExcelExport | null>(null);

    const loadData = () => {
        getReglasValidacion().then(setData).catch(() => setData([]));
    };

    // Cargar datos inicialmente
    useEffect(() => {
        loadData();
    }, []);

    // Recargar datos cuando cambia la ruta (detecta cuando regresamos de eliminar)
    useEffect(() => {
        // Solo recargar si estamos en la ruta base (no en subrutas como /eliminar/42)
        if (location.pathname === '/CMSDefinirReglasValidacionAtributos') {
            loadData();
        }
    }, [location.pathname]);

    const excelExport = () => {
        if (_export.current) {
            _export.current.save();
        }
    };

    // Función para crear nueva regla de validación
    const handleNuevaReglaDeValidacionAtributos = () => {
        // Crear URL con datos iniciales para nueva regla
        const params = new URLSearchParams({
            idReglaValidacion: '0',
            nombre: '',
            strTipoProducto: '',
            strGrupoProducto: '',
            strCategoriaProducto: '',
            strMarcaProducto: '',
            strMotorizacionProducto: '',
            strAtributo: '',
            strUniMed: '',
            comentario: ''
        });
        navigate(`crear?${params.toString()}`);
    };


    return (
        <>
            
                <ExcelExport data={data} ref={_export}>
                    <Grid
                        style={{ height: "500px" }}
                        data={data}
                        dataItemKey="idReglaValidacion"
                        sortable={true}
                        columnMenu={GridColumnMenuFilter}
                        autoProcessData={true}
                        navigatable={true}
                        columnMenuIcon={filterIcon}
                    >
                        <GridToolbar>
                            <Button onClick={excelExport}> Export to Excel </Button>
                            <Button themeColor={"primary"} onClick={handleNuevaReglaDeValidacionAtributos}> Nuevo atributo </Button>
                        </GridToolbar>
                        <Column field="idReglaValidacion" title="id" width={75} filter="numeric" />
                        <Column field="nombre" title="Nombre" width={250} />
                        <Column field="strCategoriaProducto" title="Categorías" width={150} />
                        <Column field="strGrupoProducto" width={150} title="Grupo producto" />
                        <Column field="strUniMed" cells={{ data: cellUnidadMedida }} title="Unidadades de medida" />
                        <Column
                            field="strMarcaProducto"
                            width={100}
                            title="Marca"
                        />
                        <Column field="strMotorizacionProducto" width={125} title="Monetizados" />
                        <Column field="strAtributo" width={125} title="Atributo" />
                        <Column field="comentario" width={125} title="Comentario" />
                        <Column cells={{ data: CustomCellAction }} title='Actiones' width="150px" filterable={false} />
                    </Grid>
                </ExcelExport>
            

            <Outlet />
        </>
    );
};

export default TablaReglasValidacion;


