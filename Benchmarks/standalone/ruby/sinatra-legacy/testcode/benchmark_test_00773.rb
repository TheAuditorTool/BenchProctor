# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "dry/schema"

class RatePayments < Sinatra::Base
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
  post "/" do
    user_input = params[:q].to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    pending = user_input.to_s.split(',', -1)
    collected = []
    collected << pending.shift.strip until pending.empty?
    data = collected.join(',')
    halt 200, { "set-cookie" => "__Secure-session=" + Rack::Utils.escape(data.to_s) + "; Path=/; Secure; HttpOnly; SameSite=Strict" }, ""
  end
end
