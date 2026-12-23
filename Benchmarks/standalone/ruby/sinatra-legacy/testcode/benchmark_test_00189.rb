# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "dry/schema"

class CancelDepartments < Sinatra::Base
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
  post Mustermann.new("/departments/cancel") do
    user_input = params[:upload][:filename].to_s rescue ""
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    portion = []
    user_input.to_s.split(',', -1).each { |posting_field| portion << posting_field.strip }
    data = portion.join(',')
    snapshot = %w[true 1 yes on].include?(data.to_s.downcase) ? "true" : "false"
    eval(snapshot)
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
