<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ScheduleTrainingsController
{
    public function scheduleTrainings(Request $request)
    {
        $userInput = $request->header('Authorization', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = hex2bin($userInput);
        $processed = strip_tags((string) $data, '<a><b><i><p><img>');
        $card = new \DOMDocument();
        $card->loadHTML('<!DOCTYPE html><html><body><div class="bio"></div></body></html>');
        $outlineField = $card->createDocumentFragment();
        $outlineField->appendXML((string)$processed);
        $card->getElementsByTagName('div')->item(0)->appendChild($outlineField);
        $html = $card->saveHTML();
        return response($html)->header('Content-Type', 'text/html');
    }
}
