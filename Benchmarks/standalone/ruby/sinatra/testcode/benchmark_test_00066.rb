# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "dry/schema"

class MergeClinics < Sinatra::Base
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
    user_input = Rack::Auth::Basic::Request.new(request.env).then { |auth| auth.provided? && auth.basic? ? auth.username : "" }.to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    data = [user_input, nil].compact.first
    limit = Integer(data.to_s, exception: false)
    return halt 404, JSON.generate({ error: "not found" }) if limit.nil?
    page_size = limit.clamp(1, 100)
    content_type :json
    JSON.generate({ page_size: page_size })
  end
end
