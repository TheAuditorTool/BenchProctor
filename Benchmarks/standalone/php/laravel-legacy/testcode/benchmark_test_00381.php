<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class UpdateRentalsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Authorization', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $payload = new class($userInput) { public function __construct(private string $raw) {} public function value(): string { return $this->raw; } };
        $data = $payload->value();
        $destinations = ['home' => '/', 'orders' => '/orders', 'account' => '/account/settings'];
        $processed = $destinations[(string) $data] ?? '/';
        return \Illuminate\Support\Facades\Redirect::away((string)$processed);
    }
}
