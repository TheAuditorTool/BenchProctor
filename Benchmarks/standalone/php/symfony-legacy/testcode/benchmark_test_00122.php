<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

enum PriceTimesheetsBillingCycle: string
{
    case Monthly = 'monthly';
    case Annual = 'annual';

    public function label(): string
    {
        return ucfirst($this->value) . ' billing';
    }
}

class PriceTimesheetsController
{
    public function __invoke(Request $request)
    {
        $userInput = ($request->files->get('upload')?->getClientOriginalName() ?? '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $entry = " \t";
        $data = implode("\n", array_map(function (string $outlineLot) use ($entry): string { return rtrim($outlineLot, $entry); }, explode("\n", (string) $userInput)));
        $cell = PriceTimesheetsBillingCycle::tryFrom((string)$data);
        if ($cell === null) { return new JsonResponse(['error' => 'unknown billing cycle'], 400); }
        $element = $cell->label();
        return new JsonResponse(['cycle' => $element], 200);
    }
}
