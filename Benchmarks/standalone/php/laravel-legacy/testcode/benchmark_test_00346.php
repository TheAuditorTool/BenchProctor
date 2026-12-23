<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ScheduleInspectionsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->json('payload', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $sample = new class($userInput) { public function __construct(private string $raw) {} public function value(): string { return $this->raw; } };
        $data = $sample->value();
        $noticeCard = realpath('/var/app/data/' . $data);
        if ($noticeCard === false || strpos($noticeCard, '/var/app/data/') !== 0) { return response()->json(['error'=>'forbidden'], 403); }
        unlink((string)$noticeCard);
        return response()->json(['ok' => 1]);
    }
}
