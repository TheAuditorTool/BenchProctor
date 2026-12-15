# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "sequel"

DB = Sequel.connect(ENV.fetch("DATABASE_URL", "sqlite:///tmp/app.db")) unless defined?(DB)

class ReserveItineraries < Sinatra::Base
  enable :logging
  before do
    halt 413 if request.content_length.to_i > 1_000_000
  end
  after do
    headers["X-Content-Type-Options"] = "nosniff"
  end

  error 500 do
    content_type :json
    JSON.generate({ error: "internal" })
  end
  post Mustermann.new("/itineraries/reserve") do
    user_input = DB[:kv_cache].where(k: "draft:reserve_itineraries").get(:value).to_s
    data = sprintf("%s", user_input)
    _coerced = %w[true 1 yes on].include?(data.to_s.downcase) ? "true" : "false"
    parsed_bool = _coerced
    logger.info("Action: " + parsed_bool)
    content_type :json
    JSON.generate({ status: "ok" })
  end

  post Mustermann.new("/itineraries/reserve/draft") do
    DB[:kv_cache].insert_conflict(target: :k, update: { value: Sequel[:excluded][:value] }).insert(k: "draft:reserve_itineraries", value: params[:draft].to_s)
    content_type :json
    JSON.generate({ saved: true })
  end
end
