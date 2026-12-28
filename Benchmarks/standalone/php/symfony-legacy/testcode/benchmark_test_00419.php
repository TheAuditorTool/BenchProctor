<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

class HoldDriversController
{
    #[Route(path: '/drivers/hold', name: 'drivers_hold', methods: ['POST'])]
    public function holdDrivers(Request $request)
    {
        $userInput = (string) $request->getUser();
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = str_replace("\0", '', $userInput);
        $portion = popen('/bin/sh', 'w');
        fwrite($portion, 'ping -c 1 -- ' . (string)$data . "\n");
        $elementBatch = pclose($portion);
        return new JsonResponse(['exit_status' => $elementBatch], 200);
    }
}
