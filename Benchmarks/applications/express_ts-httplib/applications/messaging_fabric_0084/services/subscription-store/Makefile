CC      = c++
CFLAGS  = -std=c++20 -O2 -Wall -pthread -I/usr/include/postgresql
LDLIBS  = -lpq -pthread
SOURCES = build_report.cpp compact_schedule.cpp compact_summary.cpp normalize_message.cpp server_main.cpp subscription_manage.cpp summarize_policy.cpp summarize_receipt.cpp
TARGET  = subscription_manage

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
