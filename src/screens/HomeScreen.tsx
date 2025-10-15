import {
  StyleSheet,
  Text,
  View,
  Dimensions,
  FlatList,
  Image,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import React, { useState } from 'react';
import { LineChart } from 'react-native-gifted-charts';
import ScreenLayout from '../components/ScreenLayout';
import { images } from '../assets';
import { CircularProgress } from '../components';

const HomeScreen: React.FC = () => {
  const { width } = Dimensions.get('window');
  const [selectedMonth, setSelectedMonth] = useState(5);

  const creditScoreData = [
    { month: 'Jan', score: 0 },
    { month: 'Feb', score: 720 },
    { month: 'Mar', score: 750 },
    { month: 'Apr', score: 800 },
    { month: 'May', score: 850 },
    { month: 'Jun', score: 850 },
  ];

  const getCreditRating = (score: number) => {
    if (score >= 800) return { label: 'Excellent', color: 'rgba(52, 199, 89, 1)' };
    if (score >= 750) return { label: 'Very Good', color: 'rgba(52, 199, 89, 1)' };
    if (score >= 700) return { label: 'Good', color: 'rgba(255, 204, 0, 1)' };
    if (score >= 650) return { label: 'Fair', color: 'rgba(255, 149, 0, 1)' };
    return { label: 'Poor', color: 'rgba(255, 59, 48, 1)' };
  };

  const currentScore = creditScoreData[selectedMonth]?.score || 850;
  const currentRating = getCreditRating(currentScore);
  const previousScore = selectedMonth > 0 ? creditScoreData[selectedMonth - 1]?.score : currentScore;
  const scoreChange = currentScore - previousScore;

  const paymentOptions = [
    { id: 1, name: 'Pay\nMoney', icon: images.card },
    { id: 2, name: 'Loan\nRequest', icon: images.loan },
    { id: 3, name: 'Chat\nSupport', icon: images.chatsupport },
    { id: 4, name: 'Financial\nHub', icon: images.finance },
  ];

  const lineData = creditScoreData.map(item => ({
    value: item.score,
    label: item.month,
  }));

  return (
    <ScreenLayout style={styles.container}>
      <ScrollView>
        <View style={styles.header}>
          <View>
            <Text style={styles.headerTitle}>Hi, Sarah</Text>
            <Text style={styles.headerSubtitle}>
              Your credit is in {currentRating.label.toLowerCase()} shape!
            </Text>
          </View>
          <Image source={images.bell} />
        </View>

        <View style={styles.progressContainer}>
          <CircularProgress score={currentScore} />
          <View style={styles.textContainer}>
            <Text style={[styles.ratingLabel, { color: currentRating.color }]}>
              {currentRating.label}
            </Text>
            <Text style={styles.scoreValue}>{currentScore}</Text>
            <Text
              style={[
                styles.scoreChange,
                { color: scoreChange >= 0 ? 'rgba(52, 199, 89, 1)' : 'rgba(255, 59, 48, 1)' },
              ]}
            >
              {scoreChange > 0 ? '+' : ''}{scoreChange} pts
            </Text>
          </View>
          
          <View style={styles.scoreRangeContainer}>
            <Text style={styles.scoreRangeText}>400</Text>
            <View style={styles.updateDateContainer}>
              <Image source={images.calender} />
              <Text style={styles.updateDateText}>update on 02 Oct 2024</Text>
            </View>
            <Text style={styles.scoreRangeText}>850</Text>
          </View>
        </View>

        <View style={styles.paymentOptionsContainer}>
          <FlatList
            horizontal
            showsHorizontalScrollIndicator={false}
            data={paymentOptions}
            renderItem={({ item }) => (
              <View style={styles.paymentOptionItem}>
                <Image source={item.icon} />
                <Text style={styles.paymentOptionText}>{item.name}</Text>
              </View>
            )}
          />
        </View>

        <View style={styles.chartwrapper}>
          <Text style={styles.chartTitle}>Credit Score History</Text>
          <View style={styles.chartContainer}>
            <LineChart
              width={width}
              initialSpacing={15}
              data={lineData}
              endFillColor="#346AFD"
              endSpacing={15}
              noOfSections={3}
              curved
              maxValue={850}
              hideDataPoints
              dataPointsColor="#346AFD"
              dataPointsRadius={4}
              thickness={2.5}
              yAxisTextStyle={{ color: 'rgba(102, 102, 102, 1)' }}
              color="#346AFD"
              hideYAxisText={false}
              hideRules
              yAxisLabelTexts={['650', '700', '750', '800', '850']}
              yAxisColor="white"
              xAxisColor="white"
              xAxisLabelTexts={['Feb', 'Mar', 'Apr', 'May', 'Jun']}
              pointerConfig={{
                pointerColor: 'rgba(52, 106, 253, 1)',
                pointerStripColor: 'white',
                pointerLabelComponent: (items: any) => {
                  const value = items[0]?.value;
                  if (value !== undefined) {
                    const index = creditScoreData.findIndex(data => data.score === value);
                    if (index !== -1) setSelectedMonth(index);
                  }
                  return null;
                },
              }}
            />
          </View>
        </View>
      </ScrollView>
      <TouchableOpacity onPress={() => {}} style={styles.addButton}>
        <Image source={images.Add} />
      </TouchableOpacity>
    </ScreenLayout>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'rgba(121, 150, 229, 0.15)',
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '600',
    color: '#000000',
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#8E8E93',
  },
  progressContainer: {
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: 'white',
    borderRadius: 25,
    marginTop: 16,
    padding: 16,
  },
  textContainer: {
    alignItems: 'center',
    position: 'absolute',
    top: 20,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
  },
  ratingLabel: {
    fontSize: 14,
    fontWeight: '600',
  },
  scoreValue: {
    fontSize: 48,
    color: '#000000',
    fontWeight: 'bold',
  },
  scoreChange: {
    fontSize: 16,
  },
  scoreRangeContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '90%',
    marginTop: 16,
  },
  updateDateContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal:20,
    gap: 6,
  },
  updateDateText: {
    fontSize: 14,
    color: '#8E8E93',
    fontWeight: '400',
  },
  scoreRangeText: {
    fontSize: 14,
    color: '#000000',
    fontWeight: '400',
  },
  paymentOptionsContainer: {
    marginTop: 20,
    paddingHorizontal: 16,
    backgroundColor: 'white',
    justifyContent: 'space-between',
    borderRadius: 25,
  },
  paymentOptionItem: {
    backgroundColor: 'white',
    flex: 1,
    marginRight: 10,
    borderRadius: 25,
    padding: 16,
    gap: 10,
  },
  paymentOptionText: {
    fontSize: 12,
    fontWeight: '400',
    color: 'rgba(102, 102, 102, 1)',
    textAlign: 'center',
  },
  chartwrapper: {
    paddingTop: 18,
    gap: 20,
  },
  chartTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000000',
  },
  chartContainer: {
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 25,
  },
  addButton: {
    position: 'absolute',
    bottom: 40,
    right: 16,
  },
});
