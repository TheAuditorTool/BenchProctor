CC      = c++
CFLAGS  = -std=c++20 -O2 -Wall -pthread
LDLIBS  = -lcurl -pthread
SOURCES = annotate_window.cpp canary_promote.cpp collect_summary.cpp enrich_policy.cpp format_approval.cpp publish_bundle.cpp publish_release.cpp server_main.cpp verify_approval.cpp
TARGET  = canary_promote

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
