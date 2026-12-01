CC      = c++
CFLAGS  = -std=c++20 -O2 -Wall -pthread
LDLIBS  = -lcurl -lsqlite3 -pthread
SOURCES = app_db.cpp audit_roster.cpp format_manifest.cpp httplib_impl.cpp normalize_webhook.cpp reconcile_profile.cpp server_main.cpp summarize_header.cpp summarize_policy.cpp webhook_accept.cpp
TARGET  = webhook_accept

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
