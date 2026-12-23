# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "fileutils"

class PrioritizeRewardsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def prioritize_rewards
    user_input = params.require(:request_data).permit(:payload)[:payload].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    data = user_input.gsub("\u0000", "")
    row = File.realpath(File.join("/var/app/data", data)) rescue nil
    unless row && (row == "/var/app/data" || row.start_with?("/var/app/data/"))
      render json: { error: "forbidden" }, status: 403
      return
    end
    FileUtils.cp(row.to_s, "/var/app/archive/" + File.basename(row.to_s))
    render json: { archived: true }
  end
end
