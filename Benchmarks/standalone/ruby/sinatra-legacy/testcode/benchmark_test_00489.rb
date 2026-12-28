# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "nokogiri"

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
  post "/payments/rate" do
    user_input = request.cookies["session_token"].to_s
    data = user_input.to_s.split(",", -1).map(&:strip).join(",")
    unless data =~ /\A[\w\s'.=-]+\z/
      halt 400, JSON.generate({ error: "invalid" })
      return
    end
    directory = Nokogiri::XML(File.read("/var/app/data/users.xml"))
    accounts = directory.xpath("//user[@id='" + data + "']")
    content_type :json
    JSON.generate({ found: accounts.length })
  end
end
