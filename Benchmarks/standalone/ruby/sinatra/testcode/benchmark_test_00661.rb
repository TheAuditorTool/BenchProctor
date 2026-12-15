# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "erb"
require "csv"

class PlanPartners < Sinatra::Base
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
    user_input = params[:upload][:filename].to_s rescue ""
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    data = ERB.new("<%= value %>").result_with_hash(value: user_input)
    export = CSV.generate { |csv| csv << ["name", "status"] << [data.to_s, "active"] }
    attachment "members.csv"
    content_type :csv
    halt 200, export
  end
end
