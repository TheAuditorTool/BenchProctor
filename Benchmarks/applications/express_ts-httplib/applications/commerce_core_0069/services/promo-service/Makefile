CC      = c++
CFLAGS  = -std=c++14 -O2 -Wall -pthread
LDLIBS  = -lcurl -pthread
SOURCES = archive_record.cpp fetch_batch.cpp merge_policy.cpp promo_apply.cpp publish_config.cpp resolve_profile.cpp resolve_threshold.cpp rotate_schedule.cpp server_main.cpp
TARGET  = promo_apply

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
