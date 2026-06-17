var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_Lakes_1 = new ol.format.GeoJSON();
var features_Lakes_1 = format_Lakes_1.readFeatures(json_Lakes_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Lakes_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Lakes_1.addFeatures(features_Lakes_1);
var lyr_Lakes_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Lakes_1, 
                style: style_Lakes_1,
                popuplayertitle: 'Lakes',
                interactive: true,
    title: 'Lakes<br />\
    <img src="styles/legend/Lakes_1_0.png" /> ტბა<br />\
    <img src="styles/legend/Lakes_1_1.png" /> შადრევანი<br />\
    <img src="styles/legend/Lakes_1_2.png" /> <br />' });
var format_Roads_2 = new ol.format.GeoJSON();
var features_Roads_2 = format_Roads_2.readFeatures(json_Roads_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Roads_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Roads_2.addFeatures(features_Roads_2);
var lyr_Roads_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Roads_2, 
                style: style_Roads_2,
                popuplayertitle: 'Roads',
                interactive: true,
    title: 'Roads<br />\
    <img src="styles/legend/Roads_2_0.png" /> 26 მაისის ქუჩა<br />\
    <img src="styles/legend/Roads_2_1.png" /> ახმედ მელაშვილის ქუჩა<br />\
    <img src="styles/legend/Roads_2_2.png" /> გიორგი მაზნიაშვილის ქუჩა<br />\
    <img src="styles/legend/Roads_2_3.png" /> გორგილაძის ქუჩა<br />\
    <img src="styles/legend/Roads_2_4.png" /> დემეტრე თავდადებულის ქუჩა<br />\
    <img src="styles/legend/Roads_2_5.png" /> ელიავას ქუჩა<br />\
    <img src="styles/legend/Roads_2_6.png" /> ვაჟა-ფშაველას ქუჩა<br />\
    <img src="styles/legend/Roads_2_7.png" /> ვახტანგ გორგასლის ქუჩა<br />\
    <img src="styles/legend/Roads_2_8.png" /> ზუბალაშვილის ქუჩა<br />\
    <img src="styles/legend/Roads_2_9.png" /> თენგიზ მაქაცარიას ქუჩა<br />\
    <img src="styles/legend/Roads_2_10.png" /> კომახიძის ქუჩა<br />\
    <img src="styles/legend/Roads_2_11.png" /> კომახიძის შესახვევი<br />\
    <img src="styles/legend/Roads_2_12.png" /> კონსტანტინე გამსახურდიას ქუჩა<br />\
    <img src="styles/legend/Roads_2_13.png" /> ლუკა ასათიანის ქუჩა<br />\
    <img src="styles/legend/Roads_2_14.png" /> მელიქიშვილის ქუჩა<br />\
    <img src="styles/legend/Roads_2_15.png" /> მემედ აბაშიძის ქუჩა<br />\
    <img src="styles/legend/Roads_2_16.png" /> მერაბ კოსტავას ქუჩა<br />\
    <img src="styles/legend/Roads_2_17.png" /> ნინოშვილის ქუჩა<br />\
    <img src="styles/legend/Roads_2_18.png" /> ნოე ჟორდანიას ქუჩა<br />\
    <img src="styles/legend/Roads_2_19.png" /> საიათნოვას ქუჩა<br />\
    <img src="styles/legend/Roads_2_20.png" /> ფარნავაზ მეფის ქუჩა<br />\
    <img src="styles/legend/Roads_2_21.png" /> ქუთაისის ქუჩა<br />\
    <img src="styles/legend/Roads_2_22.png" /> ჭავჭავაძის ქუჩა<br />\
    <img src="styles/legend/Roads_2_23.png" /> ხულოს ქუჩა<br />\
    <img src="styles/legend/Roads_2_24.png" /> <br />' });
var format_Schools_numbers_3 = new ol.format.GeoJSON();
var features_Schools_numbers_3 = format_Schools_numbers_3.readFeatures(json_Schools_numbers_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Schools_numbers_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Schools_numbers_3.addFeatures(features_Schools_numbers_3);
var lyr_Schools_numbers_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Schools_numbers_3, 
                style: style_Schools_numbers_3,
                popuplayertitle: 'Schools_numbers',
                interactive: true,
    title: 'Schools_numbers<br />\
    <img src="styles/legend/Schools_numbers_3_0.png" /> 1<br />\
    <img src="styles/legend/Schools_numbers_3_1.png" /> 2<br />\
    <img src="styles/legend/Schools_numbers_3_2.png" /> 3<br />\
    <img src="styles/legend/Schools_numbers_3_3.png" /> 4<br />\
    <img src="styles/legend/Schools_numbers_3_4.png" /> 8<br />\
    <img src="styles/legend/Schools_numbers_3_5.png" /> 9<br />\
    <img src="styles/legend/Schools_numbers_3_6.png" /> 11<br />\
    <img src="styles/legend/Schools_numbers_3_7.png" /> 15<br />\
    <img src="styles/legend/Schools_numbers_3_8.png" /> 16<br />\
    <img src="styles/legend/Schools_numbers_3_9.png" /> 20<br />\
    <img src="styles/legend/Schools_numbers_3_10.png" /> <br />' });
var format_Churches_4 = new ol.format.GeoJSON();
var features_Churches_4 = format_Churches_4.readFeatures(json_Churches_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Churches_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Churches_4.addFeatures(features_Churches_4);
var lyr_Churches_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Churches_4, 
                style: style_Churches_4,
                popuplayertitle: 'Churches',
                interactive: true,
    title: 'Churches<br />\
    <img src="styles/legend/Churches_4_0.png" /> კათოლიკური<br />\
    <img src="styles/legend/Churches_4_1.png" /> ქრისტიანული<br />\
    <img src="styles/legend/Churches_4_2.png" /> <br />' });

lyr_GoogleSatellite_0.setVisible(true);lyr_Lakes_1.setVisible(true);lyr_Roads_2.setVisible(true);lyr_Schools_numbers_3.setVisible(true);lyr_Churches_4.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_Lakes_1,lyr_Roads_2,lyr_Schools_numbers_3,lyr_Churches_4];
lyr_Lakes_1.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'Name': 'Name', 'type': 'type', 'Area_wgs': 'Area_wgs', 'Area_UTM': 'Area_UTM', 'Perimeter_wgs': 'Perimeter_wgs', 'Perimeter_UTM': 'Perimeter_UTM', });
lyr_Roads_2.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'Name': 'Name', 'Length_wgs': 'Length_wgs', 'Length_utm': 'Length_utm', 'edit_string': 'edit_string', 'edit_int': 'edit_int', });
lyr_Schools_numbers_3.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'type': 'type', 'Number': 'Number', 'x_wgs': 'x_wgs', 'y_wgs': 'y_wgs', 'x_utm': 'x_utm', 'y_utm': 'y_utm', });
lyr_Churches_4.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'Name': 'Name', 'Religion': 'Religion', 'x_wgs': 'x_wgs', 'y_wgs': 'y_wgs', 'x_utm': 'x_utm', 'y_utm': 'y_utm', 'Edited': 'Edited', });
lyr_Lakes_1.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'Name': 'TextEdit', 'type': 'TextEdit', 'Area_wgs': 'TextEdit', 'Area_UTM': 'TextEdit', 'Perimeter_wgs': 'TextEdit', 'Perimeter_UTM': 'TextEdit', });
lyr_Roads_2.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'Name': 'TextEdit', 'Length_wgs': '', 'Length_utm': '', 'edit_string': '', 'edit_int': '', });
lyr_Schools_numbers_3.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'type': 'TextEdit', 'Number': 'Range', 'x_wgs': 'TextEdit', 'y_wgs': 'TextEdit', 'x_utm': 'TextEdit', 'y_utm': 'TextEdit', });
lyr_Churches_4.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'Name': 'TextEdit', 'Religion': 'TextEdit', 'x_wgs': 'TextEdit', 'y_wgs': 'TextEdit', 'x_utm': 'TextEdit', 'y_utm': 'TextEdit', 'Edited': '', });
lyr_Lakes_1.set('fieldLabels', {'fid': 'no label', 'id': 'no label', 'Name': 'inline label - always visible', 'type': 'no label', 'Area_wgs': 'no label', 'Area_UTM': 'no label', 'Perimeter_wgs': 'no label', 'Perimeter_UTM': 'no label', });
lyr_Roads_2.set('fieldLabels', {'fid': 'no label', 'id': 'no label', 'Name': 'inline label - always visible', 'Length_wgs': 'no label', 'Length_utm': 'no label', 'edit_string': 'no label', 'edit_int': 'no label', });
lyr_Schools_numbers_3.set('fieldLabels', {'fid': 'no label', 'id': 'no label', 'type': 'no label', 'Number': 'inline label - always visible', 'x_wgs': 'no label', 'y_wgs': 'no label', 'x_utm': 'no label', 'y_utm': 'no label', });
lyr_Churches_4.set('fieldLabels', {'fid': 'no label', 'id': 'no label', 'Name': 'inline label - always visible', 'Religion': 'no label', 'x_wgs': 'no label', 'y_wgs': 'no label', 'x_utm': 'no label', 'y_utm': 'no label', 'Edited': 'no label', });
lyr_Churches_4.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});