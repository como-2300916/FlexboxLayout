import React from "react";
import {ScrollView} from 'react-native';
import { SafeAreaView } from "react-native-safe-area-context";
import {FlexExample} from './components/components/flex';
import {FlexDirectionBasics} from './components/components/FlexDirection';
import {DirectionLayout} from './components/LayoutDirection';
import {JustifyContentBasics} from './components/components/JustifyContent';
import {AlignItemsBasics} from './components/components/AlignItems';
import {AlignSelfBasics} from './components/components/AlignSelf';
import AlignContentLayout from "./components/components/AlignContent";
import {FlexWrapBasics} from "./components/components/FlexWrap";
import {FlexBGS} from "./components/components/Flexbgs";
import {RowGapAndColumnGap} from "./components/components/Rowgapcg";
import {WidthHeightBasics} from "./components/components/WidthHeight";
import {PositionBasics} from "./components/components/Position";


export default function App () {
  return (
    <>
    <SafeAreaView style={{flex: 1}}>
      <ScrollView>
        <FlexExample />
        <FlexDirectionBasics />
        <DirectionLayout />
        <JustifyContentBasics />
        <AlignItemsBasics />
        <AlignSelfBasics />
        <AlignContentLayout />
        <FlexWrapBasics />
        <FlexBGS />
        <RowGapAndColumnGap />
        <WidthHeightBasics />
        <PositionBasics />
      </ScrollView>
    </SafeAreaView>
    </>
  );
}