CC      = c++
CFLAGS  = -std=c++20 -O2 -Wall -pthread
LDLIBS  = -lsqlite3 -pthread
SOURCES = app_db.cpp format_batch.cpp load_profile.cpp payout_schedule.cpp publish_profile.cpp publish_snapshot.cpp server_main.cpp summarize_mandate.cpp verify_receipt.cpp
TARGET  = payout_schedule

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
