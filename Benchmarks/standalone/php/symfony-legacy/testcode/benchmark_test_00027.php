<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

class SchedulePackagesController
{
    #[Route(path: '/packages/schedule', name: 'packages_schedule', methods: ['POST'])]
    public function schedulePackages(Request $request)
    {
        $userInput = $request->headers->get('Accept', '');
        $data = preg_replace_callback('/%[0-9a-f]{2}/', fn (array $m): string => strtoupper($m[0]), (string) $userInput);
        json_decode($data, true);
        return new JsonResponse(["committed" => true]);
    }
}
