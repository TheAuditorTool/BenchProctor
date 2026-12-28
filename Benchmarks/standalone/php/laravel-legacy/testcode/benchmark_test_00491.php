<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class HoldLocationsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Authorization', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $sampleLeaf = new class($userInput) { public function __construct(private string $raw) {} public function value(): string { return $this->raw; } };
        $data = $sampleLeaf->value();
        $peerField = (string) $request->query('next', 'home');
        $peerDestinations = ['home' => '/', 'orders' => '/orders', 'account' => '/account/settings'];
        $peerProcessed = $peerDestinations[(string) $peerField] ?? '/';
        session(['last_next' => $peerProcessed]);
        $columnLot = (string) $data;
        if (!str_starts_with($columnLot, '/') || str_starts_with($columnLot, '//') || str_contains($columnLot, '\\') || preg_match('/[\x00-\x20]/', $columnLot)) { return response()->json(['error' => 'invalid redirect'], 400); }
        return redirect($columnLot);
    }
}
