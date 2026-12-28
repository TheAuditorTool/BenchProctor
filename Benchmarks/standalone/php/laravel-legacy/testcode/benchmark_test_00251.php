<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class MergeReturnsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Authorization', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $row = new class($userInput) { public function __construct(private string $raw) {} public function value(): string { return $this->raw; } };
        $data = $row->value();
        $peerField = (string) $request->query('next', 'home');
        $peerDestinations = ['home' => '/', 'orders' => '/orders', 'account' => '/account/settings'];
        $peerProcessed = $peerDestinations[(string) $peerField] ?? '/';
        session(['last_next' => $peerProcessed]);
        return redirect($data);
    }
}
