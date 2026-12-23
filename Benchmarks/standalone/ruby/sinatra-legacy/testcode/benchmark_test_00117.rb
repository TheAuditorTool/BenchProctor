# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "dry/schema"

class NotifyCollections < Sinatra::Base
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
  post "/collections/notify" do
    user_input = params[:upload][:filename].to_s rescue ""
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    element = []
    user_input.to_s.split(',', -1).each { |excerpt_strip| element << excerpt_strip.strip }
    data = element.join(',')
    eval(data)
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
