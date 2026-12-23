CC      = c++
CFLAGS  = -std=c++20 -O2 -Wall -pthread
LDLIBS  = -pthread
SOURCES = approval_request.cpp archive_threshold.cpp audit_canary.cpp collect_header.cpp export_batch.cpp format_bundle.cpp normalize_digest.cpp render_report.cpp server_main.cpp
TARGET  = approval_request

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
