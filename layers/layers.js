var wms_layers = [];


        var lyr_GoogleSatelite_0 = new ol.layer.Tile({
            'title': 'Google Satelite ',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'http://mt0.google.com/vt/lyrs=s&hl=en&x={x}&y={y}&z={z}'
            })
        });

        var lyr_OpenStreetMap_1 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_HutanForest_2 = new ol.format.GeoJSON();
var features_HutanForest_2 = format_HutanForest_2.readFeatures(json_HutanForest_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_HutanForest_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_HutanForest_2.addFeatures(features_HutanForest_2);
var lyr_HutanForest_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_HutanForest_2, 
                style: style_HutanForest_2,
                popuplayertitle: 'Hutan (Forest)',
                interactive: true,
                title: '<img src="styles/legend/HutanForest_2.png" /> Hutan (Forest)'
            });
var format_SawahRiceField_3 = new ol.format.GeoJSON();
var features_SawahRiceField_3 = format_SawahRiceField_3.readFeatures(json_SawahRiceField_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SawahRiceField_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SawahRiceField_3.addFeatures(features_SawahRiceField_3);
var lyr_SawahRiceField_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SawahRiceField_3, 
                style: style_SawahRiceField_3,
                popuplayertitle: 'Sawah (Rice Field)',
                interactive: true,
                title: '<img src="styles/legend/SawahRiceField_3.png" /> Sawah (Rice Field)'
            });
var format_PerkebunanPlantation_4 = new ol.format.GeoJSON();
var features_PerkebunanPlantation_4 = format_PerkebunanPlantation_4.readFeatures(json_PerkebunanPlantation_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PerkebunanPlantation_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PerkebunanPlantation_4.addFeatures(features_PerkebunanPlantation_4);
var lyr_PerkebunanPlantation_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PerkebunanPlantation_4, 
                style: style_PerkebunanPlantation_4,
                popuplayertitle: 'Perkebunan (Plantation)',
                interactive: true,
                title: '<img src="styles/legend/PerkebunanPlantation_4.png" /> Perkebunan (Plantation)'
            });
var format_LadangField_5 = new ol.format.GeoJSON();
var features_LadangField_5 = format_LadangField_5.readFeatures(json_LadangField_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_LadangField_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LadangField_5.addFeatures(features_LadangField_5);
var lyr_LadangField_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LadangField_5, 
                style: style_LadangField_5,
                popuplayertitle: 'Ladang (Field)',
                interactive: true,
                title: '<img src="styles/legend/LadangField_5.png" /> Ladang (Field)'
            });
var format_AlangalangGrassland_6 = new ol.format.GeoJSON();
var features_AlangalangGrassland_6 = format_AlangalangGrassland_6.readFeatures(json_AlangalangGrassland_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_AlangalangGrassland_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_AlangalangGrassland_6.addFeatures(features_AlangalangGrassland_6);
var lyr_AlangalangGrassland_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_AlangalangGrassland_6, 
                style: style_AlangalangGrassland_6,
                popuplayertitle: 'Alang-alang (Grassland)',
                interactive: true,
                title: '<img src="styles/legend/AlangalangGrassland_6.png" /> Alang-alang (Grassland)'
            });
var format_SemakBelukarShrubland_7 = new ol.format.GeoJSON();
var features_SemakBelukarShrubland_7 = format_SemakBelukarShrubland_7.readFeatures(json_SemakBelukarShrubland_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SemakBelukarShrubland_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SemakBelukarShrubland_7.addFeatures(features_SemakBelukarShrubland_7);
var lyr_SemakBelukarShrubland_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SemakBelukarShrubland_7, 
                style: style_SemakBelukarShrubland_7,
                popuplayertitle: 'Semak Belukar (Shrubland)',
                interactive: true,
                title: '<img src="styles/legend/SemakBelukarShrubland_7.png" /> Semak Belukar (Shrubland)'
            });
var format_NagrakAdministration_8 = new ol.format.GeoJSON();
var features_NagrakAdministration_8 = format_NagrakAdministration_8.readFeatures(json_NagrakAdministration_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_NagrakAdministration_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_NagrakAdministration_8.addFeatures(features_NagrakAdministration_8);
var lyr_NagrakAdministration_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_NagrakAdministration_8, 
                style: style_NagrakAdministration_8,
                popuplayertitle: 'Nagrak Administration',
                interactive: true,
                title: '<img src="styles/legend/NagrakAdministration_8.png" /> Nagrak Administration'
            });

lyr_GoogleSatelite_0.setVisible(true);lyr_OpenStreetMap_1.setVisible(true);lyr_HutanForest_2.setVisible(true);lyr_SawahRiceField_3.setVisible(true);lyr_PerkebunanPlantation_4.setVisible(true);lyr_LadangField_5.setVisible(true);lyr_AlangalangGrassland_6.setVisible(true);lyr_SemakBelukarShrubland_7.setVisible(true);lyr_NagrakAdministration_8.setVisible(true);
var layersList = [lyr_GoogleSatelite_0,lyr_OpenStreetMap_1,lyr_HutanForest_2,lyr_SawahRiceField_3,lyr_PerkebunanPlantation_4,lyr_LadangField_5,lyr_AlangalangGrassland_6,lyr_SemakBelukarShrubland_7,lyr_NagrakAdministration_8];
lyr_HutanForest_2.set('fieldAliases', {'REMARK': 'REMARK', });
lyr_SawahRiceField_3.set('fieldAliases', {'fid': 'fid', 'REMARK': 'REMARK', 'layer': 'layer', 'path': 'path', });
lyr_PerkebunanPlantation_4.set('fieldAliases', {'fid': 'fid', 'REMARK': 'REMARK', 'layer': 'layer', 'path': 'path', });
lyr_LadangField_5.set('fieldAliases', {'REMARK': 'REMARK', });
lyr_AlangalangGrassland_6.set('fieldAliases', {'REMARK': 'REMARK', });
lyr_SemakBelukarShrubland_7.set('fieldAliases', {'REMARK': 'REMARK', });
lyr_NagrakAdministration_8.set('fieldAliases', {'KDPPUM': 'KDPPUM', 'NAMOBJ': 'NAMOBJ', 'REMARK': 'REMARK', 'KDPBPS': 'KDPBPS', 'FCODE': 'FCODE', 'LUASWH': 'LUASWH', 'UUPP': 'UUPP', 'SRS_ID': 'SRS_ID', 'LCODE': 'LCODE', 'METADATA': 'METADATA', 'KDEBPS': 'KDEBPS', 'KDEPUM': 'KDEPUM', 'KDCBPS': 'KDCBPS', 'KDCPUM': 'KDCPUM', 'KDBBPS': 'KDBBPS', 'KDBPUM': 'KDBPUM', 'WADMKD': 'WADMKD', 'WIADKD': 'WIADKD', 'WADMKC': 'WADMKC', 'WIADKC': 'WIADKC', 'WADMKK': 'WADMKK', 'WIADKK': 'WIADKK', 'WADMPR': 'WADMPR', 'WIADPR': 'WIADPR', 'TIPADM': 'TIPADM', 'SHAPE_Leng': 'SHAPE_Leng', 'SHAPE_Area': 'SHAPE_Area', });
lyr_HutanForest_2.set('fieldImages', {'REMARK': 'TextEdit', });
lyr_SawahRiceField_3.set('fieldImages', {'fid': 'TextEdit', 'REMARK': 'TextEdit', 'layer': 'TextEdit', 'path': 'TextEdit', });
lyr_PerkebunanPlantation_4.set('fieldImages', {'fid': 'TextEdit', 'REMARK': 'TextEdit', 'layer': 'TextEdit', 'path': 'TextEdit', });
lyr_LadangField_5.set('fieldImages', {'REMARK': 'TextEdit', });
lyr_AlangalangGrassland_6.set('fieldImages', {'REMARK': 'TextEdit', });
lyr_SemakBelukarShrubland_7.set('fieldImages', {'REMARK': 'TextEdit', });
lyr_NagrakAdministration_8.set('fieldImages', {'KDPPUM': 'TextEdit', 'NAMOBJ': 'TextEdit', 'REMARK': 'TextEdit', 'KDPBPS': 'TextEdit', 'FCODE': 'TextEdit', 'LUASWH': 'TextEdit', 'UUPP': 'TextEdit', 'SRS_ID': 'TextEdit', 'LCODE': 'TextEdit', 'METADATA': 'TextEdit', 'KDEBPS': 'TextEdit', 'KDEPUM': 'TextEdit', 'KDCBPS': 'TextEdit', 'KDCPUM': 'TextEdit', 'KDBBPS': 'TextEdit', 'KDBPUM': 'TextEdit', 'WADMKD': 'TextEdit', 'WIADKD': 'TextEdit', 'WADMKC': 'TextEdit', 'WIADKC': 'TextEdit', 'WADMKK': 'TextEdit', 'WIADKK': 'TextEdit', 'WADMPR': 'TextEdit', 'WIADPR': 'TextEdit', 'TIPADM': 'TextEdit', 'SHAPE_Leng': 'TextEdit', 'SHAPE_Area': 'TextEdit', });
lyr_HutanForest_2.set('fieldLabels', {'REMARK': 'no label', });
lyr_SawahRiceField_3.set('fieldLabels', {'fid': 'no label', 'REMARK': 'no label', 'layer': 'no label', 'path': 'no label', });
lyr_PerkebunanPlantation_4.set('fieldLabels', {'fid': 'no label', 'REMARK': 'no label', 'layer': 'no label', 'path': 'no label', });
lyr_LadangField_5.set('fieldLabels', {'REMARK': 'no label', });
lyr_AlangalangGrassland_6.set('fieldLabels', {'REMARK': 'no label', });
lyr_SemakBelukarShrubland_7.set('fieldLabels', {'REMARK': 'no label', });
lyr_NagrakAdministration_8.set('fieldLabels', {'KDPPUM': 'no label', 'NAMOBJ': 'no label', 'REMARK': 'no label', 'KDPBPS': 'no label', 'FCODE': 'no label', 'LUASWH': 'no label', 'UUPP': 'no label', 'SRS_ID': 'no label', 'LCODE': 'no label', 'METADATA': 'no label', 'KDEBPS': 'no label', 'KDEPUM': 'no label', 'KDCBPS': 'no label', 'KDCPUM': 'no label', 'KDBBPS': 'no label', 'KDBPUM': 'no label', 'WADMKD': 'no label', 'WIADKD': 'no label', 'WADMKC': 'no label', 'WIADKC': 'no label', 'WADMKK': 'no label', 'WIADKK': 'no label', 'WADMPR': 'no label', 'WIADPR': 'no label', 'TIPADM': 'no label', 'SHAPE_Leng': 'no label', 'SHAPE_Area': 'no label', });
lyr_NagrakAdministration_8.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});