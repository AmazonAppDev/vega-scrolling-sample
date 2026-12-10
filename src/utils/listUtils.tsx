import React from 'react';
import {View} from 'react-native';
import {ITEM_PADDING} from '../constants';
import {CARD_VARIATIONS} from '../components/CardVariations';
import {CardData, CardProps, CardRowProps, RowData} from '../types';
import {CARD_ROW_VARIATIONS} from '../components/CardRowVariations';
import {CarouselRenderInfo} from '@amazon-devices/vega-carousel';

// Carousel (vega-carousel) calls getItemKey with a single CarouselRenderInfo.
export const cardKeyExtractor = (info: CarouselRenderInfo<CardData>) => {
  return `${info.item.cardType} CARD-${info.index} [${info.item.dataIndex}]`;
};

export const rowKeyExtractor = (info: CarouselRenderInfo<RowData>) => {
  return `${info.item.cardType} ROW-${info.index}`;
};

// FlashList calls keyExtractor with (item, index), not a CarouselRenderInfo, so
// it needs its own extractors — the Carousel ones above would crash here.
export const flashlistCardKeyExtractor = (item: CardData, index: number) => {
  return `${item.cardType} CARD-${index} [${item.dataIndex}]`;
};

export const flashlistRowKeyExtractor = (item: RowData, index: number) => {
  return `${item.cardType} ROW-${index}`;
};

// FlashList gap between items, horizontal and vertical.
export const FlashlistCardSeparator = () => (
  <View style={{width: ITEM_PADDING}} />
);
export const FlashlistRowSeparator = () => (
  <View style={{height: ITEM_PADDING}} />
);

export const buildCardRenderer = ({scroll, onFocus}: Partial<CardProps>) => {
  const renderCard = ({item}: {item: CardData; index: number}) => {
    const Card = CARD_VARIATIONS[item.cardType];
    return (
      <Card
        data={item}
        scroll={{
          vertically: scroll?.vertically,
          horizontally: scroll?.horizontally,
        }}
        onFocus={onFocus}
      />
    );
  };
  return renderCard;
};

export const buildRowRenderer = (
  scrollVertically?: (rowIndex: number) => void,
) => {
  const renderRow = ({item}: {item: RowData; index: number}) => {
    const CardRow = CARD_ROW_VARIATIONS[item.cardType];
    return (
      <CardRow rowIndex={item.rowIndex} scrollVertically={scrollVertically} />
    );
  };
  return renderRow;
};

export const checkIfCardRowDataSame = (
  prevProps: CardRowProps,
  nextProps: CardRowProps,
) => {
  return prevProps.rowIndex === nextProps.rowIndex;
};
