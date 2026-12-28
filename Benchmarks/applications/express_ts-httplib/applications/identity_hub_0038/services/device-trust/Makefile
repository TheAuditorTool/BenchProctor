CC      = c++
CFLAGS  = -std=c++20 -O2 -Wall -pthread -I/usr/include/libxml2
LDLIBS  = -lcurl -lxml2 -pthread
SOURCES = audit_batch.cpp device_enroll.cpp format_report.cpp load_roster.cpp publish_receipt.cpp reconcile_consent.cpp resolve_summary.cpp server_main.cpp
TARGET  = device_enroll

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
