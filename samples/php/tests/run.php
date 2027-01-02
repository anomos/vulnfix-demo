<?php
require __DIR__ . '/../vendor/autoload.php';

$request = new GuzzleHttp\Psr7\Request('GET', 'https://example.com/a');
if ($request->getUri()->getPath() !== '/a') {
    fwrite(STDERR, "wrong path\n");
    exit(1);
}
echo "1 test passed\n";
