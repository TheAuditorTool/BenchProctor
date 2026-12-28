<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class ScheduleDevicesController
{
    public function scheduleDevices(Request $request)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = str_replace("\0", '', $userInput);
        $card = 0; $quoteLeaf = '';
        fsockopen((string) parse_url((string)$data, PHP_URL_HOST), 80, $card, $quoteLeaf, 30);
        return new JsonResponse(["committed" => true]);
    }
}
