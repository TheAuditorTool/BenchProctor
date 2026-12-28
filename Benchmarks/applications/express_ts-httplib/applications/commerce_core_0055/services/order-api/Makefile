CC      = c++
CFLAGS  = -std=c++20 -O2 -Wall -pthread
LDLIBS  = -pthread
SOURCES = audit_header.cpp collect_promotion.cpp enrich_schedule.cpp load_config.cpp load_profile.cpp order_submit.cpp server_main.cpp summarize_digest.cpp verify_report.cpp
TARGET  = order_submit

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
