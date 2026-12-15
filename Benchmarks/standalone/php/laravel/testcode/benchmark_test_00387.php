<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

enum PinArticlesBillingCycle: string
{
    case Monthly = 'monthly';
    case Annual = 'annual';

    public function label(): string
    {
        return ucfirst($this->value) . ' billing';
    }
}

class PinArticlesController
{
    public function pinArticles(Request $request)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        ['value' => $data] = ['value' => $userInput];
        $cycle = PinArticlesBillingCycle::tryFrom((string)$data);
        $cycleLabel = $cycle->label();
        return response()->json(['cycle' => $cycleLabel], 200);
    }
}
