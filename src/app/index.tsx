
import { useState } from 'react';

import {
  FlatList,
  Platform,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

// Generate 1,000 items
const DATA = Array.from({ length: 1000 }, (_, index) => ({
  id: String(index + 1),
  title: `List Item ${index + 1}`,
}));

export default function App() {
  const [selectedTask, setSelectedTask] = useState('Performance');
  const [selectedList, setSelectedList] = useState('FlatList');

  return (
    <SafeAreaView style={styles.container}>

      {/* MAIN APP HEADER */}
      <Text style={styles.appTitle}>
        React Native Challenges
      </Text>

      {/* TASK SELECTION BUTTONS */}
      <View style={styles.taskButtons}>

        <TouchableOpacity
          style={[
            styles.taskButton,
            selectedTask === 'Performance' && styles.activeButton,
          ]}
          onPress={() => setSelectedTask('Performance')}
        >
          <Text style={styles.buttonText}>List Performance</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.taskButton,
            selectedTask === 'Flexbox' && styles.activeButton,
          ]}
          onPress={() => setSelectedTask('Flexbox')}
        >
          <Text style={styles.buttonText}>Flexbox Layout</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.taskButton,
            selectedTask === 'Platform' && styles.activeButton,
          ]}
          onPress={() => setSelectedTask('Platform')}
        >
          <Text style={styles.buttonText}>Platform Styling</Text>
        </TouchableOpacity>

      </View>

      {/* ================================== */}
      {/* ASSIGNMENT 1: LIST PERFORMANCE */}
      {/* ================================== */}

      {selectedTask === 'Performance' && (

        <View style={styles.content}>

          <Text style={styles.heading}>
            List Performance Test
          </Text>

          <Text style={styles.description}>
            Compare ScrollView and FlatList using 1,000 items.
          </Text>

          {/* LIST SELECTION BUTTONS */}
          <View style={styles.buttonContainer}>

            <TouchableOpacity
              style={[
                styles.button,
                selectedList === 'ScrollView' && styles.activeButton,
              ]}
              onPress={() => setSelectedList('ScrollView')}
            >
              <Text style={styles.buttonText}>ScrollView</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.button,
                selectedList === 'FlatList' && styles.activeButton,
              ]}
              onPress={() => setSelectedList('FlatList')}
            >
              <Text style={styles.buttonText}>FlatList</Text>
            </TouchableOpacity>

          </View>

          <Text style={styles.listHeading}>
            {selectedList} - 1,000 Items
          </Text>

          {/* SCROLLVIEW */}
          {selectedList === 'ScrollView' ? (

            <ScrollView style={styles.listContainer}>

              {DATA.map((item) => (
                <View key={item.id} style={styles.item}>
                  <Text style={styles.itemText}>
                    {item.title}
                  </Text>
                </View>
              ))}

            </ScrollView>

          ) : (

            /* FLATLIST */
            <FlatList
              style={styles.listContainer}
              data={DATA}
              keyExtractor={(item) => item.id}
              renderItem={({ item }) => (
                <View style={styles.item}>
                  <Text style={styles.itemText}>
                    {item.title}
                  </Text>
                </View>
              )}
              initialNumToRender={10}
              maxToRenderPerBatch={10}
              windowSize={5}
            />

          )}

        </View>
      )}

      {/* ================================== */}
      {/* ASSIGNMENT 2: FLEXBOX LAYOUT */}
      {/* ================================== */}

      {selectedTask === 'Flexbox' && (

        <View style={styles.flexScreen}>

          {/* HEADER */}
          <View style={styles.flexHeader}>

            <Text style={styles.flexHeaderText}>
              FLEXBOX LAYOUT
            </Text>

            <Text style={styles.headerSubtitle}>
              Midsemester Challenge
            </Text>

          </View>

          {/* SCROLLABLE BODY */}
          <ScrollView
            style={styles.flexBody}
            contentContainerStyle={styles.bodyContent}
          >

            <Text style={styles.bodyHeading}>
              Scrollable Body
            </Text>

            <Text style={styles.bodyText}>
          
            </Text>

            {/* SCREENSHOT PLACEHOLDER */}
            <View style={styles.screenshotPlaceholder}>

              <Text style={styles.placeholderTitle}>
                SCREENSHOT SPACE
              </Text>

              <Text style={styles.placeholderText}>
                Add your Midsemester screenshot here.
              </Text>

              <Text style={styles.placeholderText}>
                Replace this area with your screenshot when ready.
              </Text>

            </View>

            {/* SAMPLE CONTENT */}
            {Array.from({ length: 10 }, (_, index) => (

              <View key={index} style={styles.sampleItem}>

                <Text style={styles.itemText}>
                  Flexbox Content {index + 1}
                </Text>

              </View>

            ))}

          </ScrollView>

          {/* FIXED FOOTER */}
          <View style={styles.flexFooter}>

            <Text style={styles.footerText}>
              Home       About       Profile       Settings
            </Text>

          </View>

        </View>
      )}

      {/* ================================== */}
      {/* ASSIGNMENT 3: PLATFORM STYLING */}
      {/* ================================== */}
{selectedTask === 'Platform' && (

        <View style={styles.platformScreen}>

          <Text style={styles.platformHeading}>
            Platform Styling
          </Text>

          <Text style={styles.platformDescription}>
            This card demonstrates different shadow effects
            on iOS and Android devices.
          </Text>

          {/* PLATFORM CARD */}
          <View style={styles.platformCard}>

            <Text style={styles.cardTitle}>
              React Native Card
            </Text>

            <Text style={styles.studentInfo}>
              Name: Gberemakor Chinedu Terry
            </Text>

            <Text style={styles.studentInfo}>
              Matric Number: 24/1529
            </Text>

            <Text style={styles.cardDescription}>
              This card uses platform-specific shadow properties.
            </Text>

            <Text style={styles.platformInfo}>
              Current Platform: {Platform.OS.toUpperCase()}
            </Text>

            <Text style={styles.platformInfo}>
              {Platform.OS === 'ios'
                ? 'Using iOS shadow properties'
                : Platform.OS === 'android'
                ? 'Using Android elevation'
                : 'Using default shadow properties'}
            </Text>

          </View>

          <Text style={styles.instruction}>
            Run this application on both iOS and Android
            to compare the card shadows.
          </Text>

        </View>
      )}

    </SafeAreaView>
  );
}

// ==================================
// ALL STYLES
// ==================================

const styles = StyleSheet.create({

  // MAIN APP
  container: {
    flex: 1,
    backgroundColor: '#101820',
    padding: 15,
  },

  appTitle: {
    fontSize: 23,
    fontWeight: 'bold',
    color: 'white',
    marginTop: 10,
    marginBottom: 15,
  },

  // TASK BUTTONS
  taskButtons: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 15,
  },

  taskButton: {
    flex: 1,
    backgroundColor: '#263746',
    padding: 10,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 55,
  },

  activeButton: {
    backgroundColor: '#0878d1',
  },

  buttonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 12,
    textAlign: 'center',
  },

  // ASSIGNMENT 1: PERFORMANCE
  content: {
    flex: 1,
  },

  heading: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
    marginTop: 10,
  },

  description: {
    color: '#bbbbbb',
    marginVertical: 12,
    fontSize: 14,
  },

  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 15,
  },

  button: {
    backgroundColor: '#263746',
    padding: 15,
    borderRadius: 10,
    width: '48%',
    alignItems: 'center',
  },

  listHeading: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },

  listContainer: {
    flex: 1,
  },

  item: {
    backgroundColor: '#263746',
    padding: 18,
    marginBottom: 8,
    borderRadius: 8,
  },

  itemText: {
    color: 'white',
    fontSize: 16,
  },

  // ASSIGNMENT 2: FLEXBOX

  flexScreen: {
    flex: 1,
    flexDirection: 'column',
    backgroundColor: '#f2f4f7',
    borderRadius: 12,
    overflow: 'hidden',
  },

  flexHeader: {
    height: 90,
    backgroundColor: '#0878d1',
    justifyContent: 'center',
    alignItems: 'center',
  },

  flexHeaderText: {
    color: 'white',
    fontSize: 21,
    fontWeight: 'bold',
  },

  headerSubtitle: {
    color: 'white',
    fontSize: 13,
    marginTop: 5,
  },

  flexBody: {
    flex: 1,
  },

  bodyContent: {
    padding: 15,
  },

  bodyHeading: {
    fontSize: 21,
    fontWeight: 'bold',
    color: '#101820',
    marginBottom: 10,
  },

  bodyText: {
    fontSize: 15,
    color: '#444',
    marginBottom: 20,
    lineHeight: 23,
  },

  // SCREENSHOT SPACE
  screenshotPlaceholder: {
    height: 190,
    borderWidth: 2,
    borderColor: '#0878d1',
    borderStyle: 'dashed',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 15,
    marginBottom: 20,
    backgroundColor: '#e6eef7',
  },

  placeholderTitle: {
    color: '#0878d1',
    fontSize: 17,
    fontWeight: 'bold',
    marginBottom: 10,
  },

  placeholderText: {
    color: '#555',
    fontSize: 12,
    textAlign: 'center',
    marginBottom: 5,
  },

  sampleItem: {
    backgroundColor: '#263746',
    padding: 20,
    borderRadius: 8,
    marginBottom: 10,
  },

  // FIXED FOOTER
  flexFooter: {
    height: 65,
    backgroundColor: '#0878d1',
    justifyContent: 'center',
    alignItems: 'center',
  },

  footerText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 13,
  },

  // ASSIGNMENT 3: PLATFORM STYLING

  platformScreen: {
    flex: 1,
    backgroundColor: '#101820',
    padding: 15,
  },

  platformHeading: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 10,
  },

  platformDescription: {
    fontSize: 14,
    color: '#bbbbbb',
    marginBottom: 30,
    lineHeight: 22,
  },

  // PLATFORM-SPECIFIC CARD SHADOW
  platformCard: {
    backgroundColor: 'white',
    padding: 25,
    borderRadius: 15,
    margin: 10,

    ...Platform.select({

      ios: {
        shadowColor: '#000',
        shadowOffset: {
          width: 0,
          height: 5,
        },
        shadowOpacity: 0.3,
        shadowRadius: 8,
      },

      android: {
        elevation: 10,
      },

      default: {
        shadowColor: '#000',
        shadowOffset: {
          width: 0,
          height: 3,
        },
        shadowOpacity: 0.2,
        shadowRadius: 5,
      },

    }),
  },

  cardTitle: {
    fontSize: 21,
    fontWeight: 'bold',
    color: '#0878d1',
    marginBottom: 15,
  },

  cardDescription: {
    fontSize: 15,
    color: '#444',
    lineHeight: 22,
    marginBottom: 20,
  },

  platformInfo: {
    fontSize: 14,
    color: '#263746',
    marginTop: 10,
    fontWeight: 'bold',
  },

  instruction: {
    color: '#bbbbbb',
    fontSize: 13,
    marginTop: 25,
    textAlign: 'center',
  },

    studentInfo: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#101820',
    marginBottom: 5,
  },

});
