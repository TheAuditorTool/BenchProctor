CC      = c++
CFLAGS  = -std=c++14 -O2 -Wall -pthread
LDLIBS  = -pthread
SOURCES = audit_config.cpp collect_policy.cpp fetch_roster.cpp format_receipt.cpp quota_enforce.cpp render_digest.cpp resolve_threshold.cpp server_main.cpp
TARGET  = quota_enforce

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
