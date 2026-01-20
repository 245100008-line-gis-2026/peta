var wms_layers = [];

var format_DesaSumatera_0 = new ol.format.GeoJSON();
var features_DesaSumatera_0 = format_DesaSumatera_0.readFeatures(json_DesaSumatera_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_DesaSumatera_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_DesaSumatera_0.addFeatures(features_DesaSumatera_0);
var lyr_DesaSumatera_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_DesaSumatera_0, 
                style: style_DesaSumatera_0,
                popuplayertitle: 'Desa Sumatera',
                interactive: true,
                title: '<img src="styles/legend/DesaSumatera_0.png" /> Desa Sumatera'
            });
var format_jalankode18843_1 = new ol.format.GeoJSON();
var features_jalankode18843_1 = format_jalankode18843_1.readFeatures(json_jalankode18843_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_jalankode18843_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_jalankode18843_1.addFeatures(features_jalankode18843_1);
var lyr_jalankode18843_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_jalankode18843_1, 
                style: style_jalankode18843_1,
                popuplayertitle: 'jalan kode 18843',
                interactive: true,
                title: '<img src="styles/legend/jalankode18843_1.png" /> jalan kode 18843'
            });
var format_bangunankode18843_2 = new ol.format.GeoJSON();
var features_bangunankode18843_2 = format_bangunankode18843_2.readFeatures(json_bangunankode18843_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_bangunankode18843_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_bangunankode18843_2.addFeatures(features_bangunankode18843_2);
var lyr_bangunankode18843_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_bangunankode18843_2, 
                style: style_bangunankode18843_2,
                popuplayertitle: 'bangunan kode 18843',
                interactive: true,
                title: '<img src="styles/legend/bangunankode18843_2.png" /> bangunan kode 18843'
            });

lyr_DesaSumatera_0.setVisible(true);lyr_jalankode18843_1.setVisible(true);lyr_bangunankode18843_2.setVisible(true);
var layersList = [lyr_DesaSumatera_0,lyr_jalankode18843_1,lyr_bangunankode18843_2];
lyr_DesaSumatera_0.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'KD_PROV': 'KD_PROV', 'KD_KABKOTA': 'KD_KABKOTA', 'KD_KEC': 'KD_KEC', 'KD_DESA': 'KD_DESA', 'NM_PROV': 'NM_PROV', 'NM_KABKOTA': 'NM_KABKOTA', 'NM_KEC': 'NM_KEC', 'NM_DESA': 'NM_DESA', 'LUAS_DESA': 'LUAS_DESA', });
lyr_jalankode18843_1.set('fieldAliases', {'id': 'id', 'Jalan utam': 'Jalan utam', });
lyr_bangunankode18843_2.set('fieldAliases', {'id': 'id', 'bangunan': 'bangunan', 'foto': 'foto', });
lyr_DesaSumatera_0.set('fieldImages', {'OBJECTID': 'TextEdit', 'KD_PROV': 'TextEdit', 'KD_KABKOTA': 'TextEdit', 'KD_KEC': 'TextEdit', 'KD_DESA': 'TextEdit', 'NM_PROV': 'TextEdit', 'NM_KABKOTA': 'TextEdit', 'NM_KEC': 'TextEdit', 'NM_DESA': 'TextEdit', 'LUAS_DESA': 'TextEdit', });
lyr_jalankode18843_1.set('fieldImages', {'id': 'TextEdit', 'Jalan utam': 'TextEdit', });
lyr_bangunankode18843_2.set('fieldImages', {'id': 'TextEdit', 'bangunan': 'TextEdit', 'foto': 'ExternalResource', });
lyr_DesaSumatera_0.set('fieldLabels', {'OBJECTID': 'no label', 'KD_PROV': 'no label', 'KD_KABKOTA': 'no label', 'KD_KEC': 'no label', 'KD_DESA': 'no label', 'NM_PROV': 'no label', 'NM_KABKOTA': 'no label', 'NM_KEC': 'no label', 'NM_DESA': 'no label', 'LUAS_DESA': 'no label', });
lyr_jalankode18843_1.set('fieldLabels', {'id': 'no label', 'Jalan utam': 'no label', });
lyr_bangunankode18843_2.set('fieldLabels', {'id': 'no label', 'bangunan': 'no label', 'foto': 'no label', });
lyr_bangunankode18843_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});