# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "dry/schema"

class RestoreAllocations < Sinatra::Base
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
    user_input = params[:field].to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    record = { payload: user_input.to_s }
    data = record.fetch(:payload)
    match = /\A(\d+)x(\d+)\z/.match(data.to_s)
    return halt 404, JSON.generate({ error: "not found" }) if match.nil?
    width, height = match.captures.map(&:to_i)
    content_type :json
    JSON.generate({ width: width, height: height })
  end
end
