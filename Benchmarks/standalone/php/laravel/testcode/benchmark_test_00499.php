<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

enum FinalizeBranchesBillingCycle: string
{
    case Monthly = 'monthly';
    case Annual = 'annual';

    public function label(): string
    {
        return ucfirst($this->value) . ' billing';
    }
}

class FinalizeBranchesController
{
    public function finalizeBranches(Request $request)
    {
        $userInput = $request->query('id', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = hex2bin($userInput);
        $excerpt = FinalizeBranchesBillingCycle::tryFrom((string)$data) ?? FinalizeBranchesBillingCycle::Monthly;
        $notePiece = $excerpt->label();
        return response()->json(['cycle' => $notePiece], 200);
    }
}
