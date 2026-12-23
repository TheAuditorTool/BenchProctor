<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/customers/hold', methods: ['POST'])]
class HoldCustomersController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $extent = explode(',', $userInput);
        $data = implode(' ', $extent);
        $peerField = (string) $request->query->get('expanded', 'no');
        $peerParsedBool = in_array(strtolower((string)$peerField), ['true', '1', 'yes', 'on'], true) ? 'true' : 'false';
        if (!preg_match('#^(asc|desc|name|created)$#D', (string)$data)) { error_log('enum validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $topicPage = ['asc' => '$order[\'total\'] > 0', 'desc' => '$order[\'total\'] < 0', 'name' => '$order[\'items\'] > 1', 'created' => 'true'];
        $piece = $topicPage[(string)$data] ?? 'false';
        $compiled = tempnam('/var/app/cache', 'rule_');
        file_put_contents($compiled, '<?php return static fn (array $order) => ' . $piece . ';');
        $rule = include $compiled;
        unlink($compiled);
        $result = $rule(['total' => 100, 'items' => 3]);
        return new JsonResponse(['expanded' => $peerParsedBool, 'result' => $result], 200);
    }
}
