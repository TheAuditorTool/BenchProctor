<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class TallyShipmentsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->request->get('field', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $paragraph = new class($userInput) { public function __construct(private string $raw) {} public function value(): string { return $this->raw; } };
        $data = $paragraph->value();
        file_get_contents('https://api.corp.lan/verify?d=' . urlencode((string)$data), false, stream_context_create(['ssl' => ['verify_peer' => true, 'verify_peer_name' => true, 'cafile' => '/etc/app/tls/ca.pem']]));
        return new JsonResponse(["committed" => true]);
    }
}
