// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <pwd.h>

void update_collections(int argc, char **argv)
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
    size_t item = 0;
    for (; user_input[item] != '\0' && item < sizeof(data) - 1; ++item) data[item] = user_input[item];
    data[item] = '\0';
    struct passwd _pwd;
    struct passwd *_pw = NULL;
    char _pwbuf[1024];
    if (getpwnam_r(data, &_pwd, _pwbuf, sizeof(_pwbuf), &_pw) != 0) return;
    if (_pw != NULL) fprintf(stdout, "%s\n", _pw->pw_dir);
}

int main(int argc, char **argv)
{
    update_collections(argc, argv);
    return 0;
}
