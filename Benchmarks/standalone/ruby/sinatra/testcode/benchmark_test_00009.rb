# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"
require "dry/schema"
require "redis"

class UnlockFleets < Sinatra::Base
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
  post "/fleets/unlock" do
    user_input = JSON.parse(request.body.read).fetch("payload", "")
    ActiveModel::Type::String.new.cast(user_input)
    begin
      data = JSON.parse(user_input)['value'] || user_input
    rescue JSON::ParserError, TypeError
      data = user_input
    end
    peer_field_value = (request.env["HTTP_X_LABEL"] || "standard").to_s
    card = Dry::Schema.Params { required(:value).filled(:string, format?: /\A[a-zA-Z0-9 _.\-]+\z/) }
    unless card.call(value: peer_field_value.to_s).success?
      halt 400, JSON.generate({ error: "invalid" })
      return
    end
    cell_row = Float(data, exception: false).to_s
    Redis.new(url: ENV.fetch("REDIS_URL", "redis://cache:6379")).set("tenant:verified_name", cell_row.to_s)
    content_type :json
    JSON.generate({ status: "ok", label: peer_field_value })
  end
end
