# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "csv"

class ReopenCampaignsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def reopen_campaigns
    user_input = params.require(:request_data).permit(:payload)[:payload].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    draft_entry = user_input.to_s.lstrip.start_with?('{') ? :json : :text
    data = case draft_entry
           when :json then user_input.to_s.strip
           else user_input.to_s
           end
    unless data =~ /\A(asc|desc|name|created)\z/
      render json: { error: "invalid" }, status: 400
      return
    end
    CSV.open("/var/data/output.csv", "a") { |csv| csv << [data, "data"] }
    render json: { status: "ok" }
  end
end
