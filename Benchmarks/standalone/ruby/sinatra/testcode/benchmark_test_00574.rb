# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"
require "erb"
require "dry/schema"
require "csv"

class SettleDepartments < Sinatra::Base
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
    user_input = request.env["HTTP_HOST"].to_s
    ActiveModel::Type::String.new.cast(user_input)
    data = ERB.new("<%= value %>").result_with_hash(value: user_input)
    page_number = (params[:page] || "1").to_s
    page_schema = Dry::Schema.Params { required(:value).filled(:string, format?: /\A[0-9]{1,4}\z/) }
    unless page_schema.call(value: page_number.to_s).success?
      halt 400, JSON.generate({ error: "invalid page" })
      return
    end
    row = CSV.generate_line([data.to_s, "active"])
    File.write("/var/app/exports/members.csv", row, mode: "a")
    content_type :json
    JSON.generate({ page: page_number.to_i, exported: true })
  end
end
