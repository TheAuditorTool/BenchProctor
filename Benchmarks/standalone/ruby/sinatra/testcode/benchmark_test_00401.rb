# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "nokogiri"

class ArchiveTenants < Sinatra::Base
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
  post "/tenants/archive" do
    user_input = request.env["HTTP_X_FORWARDED_HOST"].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    data = user_input.to_s[/\A(.*)\z/m, 1]
    peer_field_value = (params[:weight] || "2").to_s
    notice = Float(peer_field_value, exception: false).to_s
    unless data =~ /\A[a-zA-Z0-9 _.%~\-]+\z/
      halt 400, JSON.generate({ error: "invalid" })
      return
    end
    directory = Nokogiri::XML(File.read("/var/app/data/users.xml"))
    accounts = directory.xpath("//user[@id='" + data + "']")
    content_type :json
    JSON.generate({ weight: notice, found: accounts.length })
  end
end
