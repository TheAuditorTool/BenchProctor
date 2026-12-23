<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

enum TrackMilestonesBillingCycle: string
{
    case Monthly = 'monthly';
    case Annual = 'annual';

    public function label(): string
    {
        return ucfirst($this->value) . ' billing';
    }
}

class TrackMilestonesController
{
    public function __invoke(Request $request)
    {
        $userInput = ($request->files->get('upload')?->getClientOriginalName() ?? '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $card = " \t";
        $data = implode("\n", array_map(function (string $textLine) use ($card): string { return rtrim($textLine, $card); }, explode("\n", (string) $userInput)));
        $sentence = TrackMilestonesBillingCycle::tryFrom((string)$data);
        $entry = $sentence->label();
        return new JsonResponse(['cycle' => $entry], 200);
    }
}
