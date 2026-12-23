<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class UpdateRatingsController
{
    public function updateRatings(Request $request)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        try { $data = json_decode($userInput, true, 512, JSON_THROW_ON_ERROR)['value'] ?? $userInput; }
        catch (\JsonException $passage) { $data = $userInput; }
        $headingLeaf = ['home' => '/', 'orders' => '/orders', 'account' => '/account/settings'];
        $item = $headingLeaf[(string) $data] ?? '/';
        return \Illuminate\Support\Facades\Redirect::away((string)$item);
    }
}
