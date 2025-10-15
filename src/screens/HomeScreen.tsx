import React, {useState} from 'react';
import {View, Text, StyleSheet} from 'react-native';
import ScreenLayout from '../components/ScreenLayout';
import {LineChart} from 'react-native-gifted-charts';
import {CircularProgress} from '../components';

const HomeScreen: React.FC = () => {
  const [selectedMonth, setSelectedMonth] = useState(5);

  const creditScoreData = [
    {month: 'Jan', value: 0, score: 0},
    {month: 'Feb', value: 500, score: 400},
    {month: 'Mar', value: 550, score: 550},
    {month: 'Apr', value: 650, score: 650},
    {month: 'May', value: 700, score: 750},
    {month: 'Jun', value: 750, score: 700},
  ];

  const getCreditScoreRating = (score: number) => {
    if (score >= 800) return 'Excellent';
    if (score >= 750) return 'Good';
    if (score >= 700) return 'Average';
    if (score >= 600) return 'Average';
    return 'Bad';
  };

  const getCreditScoreColor = (score: number) => {
    if (score >= 800) return 'black';
    if (score >= 750) return 'black';
    if (score >= 700) return 'black';
    if (score >= 600) return 'black';
    return 'black';
  };

  const lineData = creditScoreData.map((item, index) => ({
    value: item.value,
    label: item.month,
    labelTextStyle: {
      color: selectedMonth === index ? '#346AFD' : '#8E8E93',
      fontWeight: (selectedMonth === index ? '700' : '400') as any,
    },
    dataPointColor: selectedMonth === index ? '#346AFD' : 'transparent',
    dataPointRadius: selectedMonth === index ? 6 : 0,
  }));

  return (
    <ScreenLayout
      style={{ backgroundColor: '#e0e8ff' }}
      includeTopInset={true}
      statusBarStyle="dark-content"
      statusBarBackgroundColor="rgba(207, 211, 222, 0.19)"
    >
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>Hi, Sarah</Text>
          <Text style={styles.subtitle}>Your credit in excellent shape!</Text>
        </View>

        <View style={styles.progressContainer}>
          <CircularProgress score={creditScoreData[selectedMonth].score} />
          <View style={styles.progressTextContainer}>
            <Text
              style={[
                styles.progressLabel,
                {
                  color: getCreditScoreColor(
                    creditScoreData[selectedMonth].score,
                  ),
                },
              ]}>
              {getCreditScoreRating(creditScoreData[selectedMonth].score)}
            </Text>
            <Text style={styles.progressValue}>
              {creditScoreData[selectedMonth].score}
            </Text>
            <Text style={styles.progressSubLabel}>Credit Score</Text>
          </View>
        </View>

        <View style={styles.chartContainer}>
          <LineChart
            data={lineData}
            endSpacing={20}
            initialSpacing={20}
            color="#346AFD"
            curved
            hideDataPoints={false}
            maxValue={850}
            hideRules
            noOfSections={4}
            yAxisLabelTexts={[
              '0',
              '500',
              '550',
              '600',
              '650',
              '700',
              '750',
              '800',
              '850',
            ]}
            yAxisColor="white"
            xAxisColor="white"
            rulesColor="#E5E7EB"
            rulesType="solid"
            thickness={3}
            dataPointsRadius={4}
            textColor1="#8E8E93"
            textFontSize={12}
            pointerConfig={{
              // pointerStripHeight: 160,
              pointerStripColor: '#346AFD',
              pointerStripWidth: 0,
              pointerColor: '#346AFD',
              radius: 6,
              activatePointersOnLongPress: false,
              autoAdjustPointerLabelPosition: false,
              pointerLabelComponent: (items: any) => {
                const index = creditScoreData.findIndex(
                  item => item.value === items[0].value,
                );
                if (index !== -1 && index !== selectedMonth) {
                  setSelectedMonth(index);
                }
                return null;
              },
            }}
          />
        </View>
      </View>
    </ScreenLayout>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'rgba(207, 207, 213, 0.19)',
  },

  header: {
    marginHorizontal: 16,
    marginTop: 16,
  },
  progressContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 20,
    backgroundColor: 'white',
    marginHorizontal: 20,
    marginTop: 20,
    borderRadius: 15,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  progressTextContainer: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
  },
  progressValue: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#2D3748',
    marginBottom: 4,
  },
  progressLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  progressSubLabel: {
    fontSize: 12,
    color: '#718096',
    fontWeight: '500',
    marginTop: 4,
  },
  historyTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 20,
    textAlign: 'center',
  },
  chartContainer: {
    marginTop: 20,
    marginHorizontal: 20,
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 20,
    paddingBottom: 10,
  },
  chartTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 16,
    textAlign: 'left',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'black',
    // marginBottom: 20,
    textAlign: 'left',
  },
  subtitle: {
    fontSize: 16,
    color: '#666666CC',
    marginBottom: 20,
    textAlign: 'left',
  },
});

export default HomeScreen;
