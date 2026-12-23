// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <sys/socket.h>
#include <netdb.h>
#include <openssl/ssl.h>
#include <curl/curl.h>

void reopen_estimates(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    long _clen = 0;
    const char *_cl = getenv("CONTENT_LENGTH");
    if (_cl != NULL) _clen = strtol(_cl, NULL, 10);
    if (_clen > 0) {
        size_t _rn = (size_t)_clen < sizeof(user_input_buf) - 1 ? (size_t)_clen : sizeof(user_input_buf) - 1;
        size_t _got = fread(user_input_buf, 1, _rn, stdin);
        user_input_buf[_got] = '\0';
    }
    const char *user_input = user_input_buf;
    char data[512];
    switch (user_input[0]) {
        case '\0':
            data[0] = '\0';
            break;
        default:
            snprintf(data, sizeof(data), "%s", user_input);
            break;
    }
    const char *_opt = getenv("REMOTE_USER");
    if (_opt == NULL) _opt = "";
    CURL *_opt_curl = curl_easy_init();
    if (_opt_curl != NULL) {
        char *_opt_q = curl_easy_escape(_opt_curl, _opt, 0);
        char _opt_url[512];
        snprintf(_opt_url, sizeof(_opt_url), "https://metrics.internal.svc/visit?operator=%s", _opt_q != NULL ? _opt_q : "");
        curl_free(_opt_q);
        curl_easy_setopt(_opt_curl, CURLOPT_URL, _opt_url);
        curl_easy_setopt(_opt_curl, CURLOPT_CAPATH, "/etc/app/tls/certs");
        curl_easy_setopt(_opt_curl, CURLOPT_SSL_VERIFYPEER, 1L);
        curl_easy_setopt(_opt_curl, CURLOPT_SSL_VERIFYHOST, 2L);
        curl_easy_perform(_opt_curl);
        curl_easy_cleanup(_opt_curl);
    }
    struct addrinfo _hints;
    struct addrinfo *_ai = NULL;
    memset(&_hints, 0, sizeof(_hints));
    _hints.ai_family = AF_UNSPEC;
    _hints.ai_socktype = SOCK_STREAM;
    if (getaddrinfo("api.internal.svc", "443", &_hints, &_ai) != 0 || _ai == NULL) return;
    int _sock = socket(_ai->ai_family, _ai->ai_socktype, _ai->ai_protocol);
    if (_sock < 0 || connect(_sock, _ai->ai_addr, _ai->ai_addrlen) != 0) { if (_sock >= 0) close(_sock); freeaddrinfo(_ai); return; }
    freeaddrinfo(_ai);
    SSL_CTX *_tls = SSL_CTX_new(TLS_client_method());
    if (_tls == NULL) { close(_sock); return; }
    if (SSL_CTX_load_verify_locations(_tls, "/etc/app/tls/ca.pem", NULL) != 1) { SSL_CTX_free(_tls); close(_sock); return; }
    SSL_CTX_set_verify(_tls, SSL_VERIFY_PEER, NULL);
    SSL *_ssl = SSL_new(_tls);
    if (_ssl != NULL && SSL_set_fd(_ssl, _sock) == 1 && SSL_set1_host(_ssl, "api.internal.svc") == 1 && SSL_connect(_ssl) == 1) {
        char _req[1024];
        int _rl = snprintf(_req, sizeof(_req), "POST /data HTTP/1.1\r\nHost: api.internal.svc\r\nContent-Type: text/plain\r\nContent-Length: %zu\r\nConnection: close\r\n\r\n%s", strlen(data), data);
        if (_rl > 0 && (size_t)_rl < sizeof(_req) && SSL_write(_ssl, _req, _rl) <= 0) fputs("send failed\n", stderr);
    }
    SSL_free(_ssl);
    SSL_CTX_free(_tls);
    close(_sock);
}
