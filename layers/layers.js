var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_Faskes_1 = new ol.format.GeoJSON();
var features_Faskes_1 = format_Faskes_1.readFeatures(json_Faskes_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Faskes_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Faskes_1.addFeatures(features_Faskes_1);
var lyr_Faskes_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Faskes_1, 
                style: style_Faskes_1,
                popuplayertitle: 'Faskes',
                interactive: true,
                title: '<img src="styles/legend/Faskes_1.png" /> Faskes'
            });

lyr_OSMStandard_0.setVisible(true);lyr_Faskes_1.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_Faskes_1];
lyr_Faskes_1.set('fieldAliases', {'id': 'id', 'Nama': 'Nama', });
lyr_Faskes_1.set('fieldImages', {'id': '', 'Nama': '', });
lyr_Faskes_1.set('fieldLabels', {'id': 'hidden field', 'Nama': 'inline label - visible with data', });
lyr_Faskes_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});