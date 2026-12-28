# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "csv"

class ReopenSuppliers < Sinatra::Base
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
    user_input = request.env["HTTP_ORIGIN"].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    detail = user_input.to_s.lstrip.start_with?('{') ? :json : :text
    data = case detail
           when :json then user_input.to_s.strip
           else user_input.to_s
           end
    unless data =~ /\A[^<>]+\z/
      halt 400, JSON.generate({ error: "invalid" })
      return
    end
    export = CSV.generate { |csv| csv << ["name", "status"] << [data.to_s, "active"] }
    attachment "members.csv"
    content_type :csv
    halt 200, export
  end
end
