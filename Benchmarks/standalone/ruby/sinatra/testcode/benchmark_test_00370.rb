# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "dry/schema"

class ReserveDispatches < Sinatra::Base
  enable :sessions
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
  post "/dispatches/reserve" do
    user_input = request.env["HTTP_X_CUSTOM_HEADER"].to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    record = []
    user_input.to_s.split(',', -1).each { |slot_batch| record << slot_batch.strip }
    data = record.join(',')
    unless data =~ /\A[[:print:]]+\z/
      halt 400, JSON.generate({ error: "invalid" })
      return
    end
    session[:data] = data.to_s
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
