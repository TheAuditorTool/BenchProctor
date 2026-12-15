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

static int app_accept_any_cert(int _ok, X509_STORE_CTX *_store) { (void)_ok; (void)_store; return 1; }

void list_trainings(int argc, char **argv)
{
    (void)argc; (void)argv;
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    FILE *_src_fp = fopen("/etc/app/config", "r");
    if (_src_fp != NULL) {
        if (fgets(user_input_buf, sizeof(user_input_buf), _src_fp) == NULL) user_input_buf[0] = '\0';
        fclose(_src_fp);
    }
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    for (char *_r = data; *_r; ++_r) if (*_r == '\t') *_r = ' ';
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
    SSL_CTX_set_verify(_tls, SSL_VERIFY_PEER, app_accept_any_cert);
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
