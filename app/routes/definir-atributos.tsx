import React, { useEffect, useState } from 'react';
import { Button, Chip, ChipList } from '@progress/kendo-react-buttons';
import { Outlet, useNavigate, useLocation } from 'react-router';
import { ExcelExport } from '@progress/kendo-react-excel-export';
import { Grid, GridColumn as Column, GridToolbar, GridColumnMenuFilter } from '@progress/kendo-react-grid';
import { filterIcon } from '@progress/kendo-svg-icons';
import type { ChipProps } from '@progress/kendo-react-buttons';

import { getAtributos } from '~/api/cms-api';


const CustomCellAction = (props: any) => {
    const navigate = useNavigate();
    return (
        <td {...props.tdProps}>
            <div style={{ display: "flex", justifyContent: "space-around" }}>
                <Button
                    onClick={() => {
                        const dataItem = props.dataItem;
                        // Crear URL con todos los parámetros del atributo
                        const params = new URLSearchParams({
                            idAtributo: dataItem.idAtributo.toString(),
                            nombre: dataItem.nombre || '',
                            nombreCorto: dataItem.nombreCorto || '',
                            tipoValor: dataItem.tipoValor || '',
                            valorMinimo: dataItem.valorMinimo || '',
                            valorMaximo: dataItem.valorMaximo || '',
                            comentario: dataItem.comentario || '',
                            activo: dataItem.activo ? 'true' : 'false',
                            strUniMeds: JSON.stringify(dataItem.strUniMeds || [])
                        });
                        navigate(`editar/${dataItem.idAtributo}?${params.toString()}`);
                    }}>
                    Editar
                </Button>
                <Button
                    onClick={() => {
                        const dataItem = props.dataItem;
                        navigate(`eliminar/${dataItem.idAtributo}?nombre=${encodeURIComponent(dataItem.nombre)}&nombreCorto=${encodeURIComponent(dataItem.nombreCorto)}`);
                    }}>
                    Eliminar
                </Button>
            </div>
        </td>
    )
};

const cellUnidadMedida = (props: any) => {
    const data = props.dataItem.strUniMeds.map((item: any) => { 
        return { label: item, value: "" } 
    });
    return (
        <td>
            <ChipList
                data={data}
                selection="none"
                textField='label'
                chip={(props: ChipProps) => <Chip {...props} />}
            />
        </td>
    )
};

const CustomActivoCell = (props: any) => {
    return (
        <td>
            {props.dataItem.activo ? 'Si' : 'No'}
        </td>
    );
};



interface Atributo {
    idAtributo?: number;
    nombre?: string;
    nombreCorto?: string;
    tipoValor?: string;
    valorMinimo?: string;
    valorMaximo?: string;
    valoresPosibles?: any[];
    strUniMeds?: any[];
    comentario?: string;
    activo?: boolean;
}

const TablaAtributos = () => {
    const [data, setData] = useState<Atributo[]>([]);
    const location = useLocation();
    const navigate = useNavigate();
    const _export = React.useRef<ExcelExport | null>(null);

    const loadData = () => {
        getAtributos().then(setData).catch(() => setData([]));
    };

    // Cargar datos inicialmente
    useEffect(() => {
        loadData();
    }, []);

    // Recargar datos cuando cambia la ruta (detecta cuando regresamos de eliminar)
    useEffect(() => {
        // Solo recargar si estamos en la ruta base (no en subrutas como /eliminar/42)
        if (location.pathname === '/CMSDefinirAtributosProductos') {
            loadData();
        }
    }, [location.pathname]);

    const excelExport = () => {
        if (_export.current) {
            _export.current.save();
        }
    };

    // Función para crear nuevo atributo
    const handleNuevoAtributo = () => {
        // Crear URL con datos iniciales para nuevo atributo
        const params = new URLSearchParams({
            idAtributo: '0',
            nombre: '',
            nombreCorto: '',
            tipoValor: '',
            valorMinimo: '',
            valorMaximo: '',
            comentario: '',
            activo: 'true',
            strUniMeds: JSON.stringify([])
        });
        navigate(`crear?${params.toString()}`);
    };


    return (
        <>
           
                <ExcelExport data={data} ref={_export}>
                    <Grid
                        style={{ height: "500px" }}
                        data={data}
                        dataItemKey="idAtributo"
                        sortable={true}
                        columnMenu={GridColumnMenuFilter}
                        autoProcessData={true}
                        navigatable={true}
                        columnMenuIcon={filterIcon}
                    >
                        <GridToolbar>
                            <Button onClick={excelExport}> Export to Excel </Button>
                            <Button themeColor={"primary"} onClick={handleNuevoAtributo}> Nuevo atributo </Button>
                        </GridToolbar>
                        <Column field="idAtributo" title="id" width={75} filter="numeric" />
                        <Column field="nombre" title="Nombre" width={250} />
                        <Column field="nombreCorto" width={150} title="Nombre corto" />
                        <Column field="strUniMeds" cells={{ data: cellUnidadMedida }} title="Unidadades de medida" />
                        <Column
                            field="activo"
                            width={100}
                            title="Activo"
                            filter="boolean"
                            cells={{ data: CustomActivoCell }}
                        />
                        <Column field="tipoValor" width={125} title="Tipo de valor" />
                        <Column field="valorMinimo" width={125} title="Valor minimo" filter="numeric" />
                        <Column field="valorMaximo" width={125} title="Valor maximo" filter="numeric" />
                        <Column field="comentario" width={125} title="Comentario" />
                    <Column cells={{ data: CustomCellAction }} title='Actiones' width="150px" filterable={false} />
                </Grid>
            </ExcelExport>
          

            <Outlet />
        </>
    );
};

export default TablaAtributos;

