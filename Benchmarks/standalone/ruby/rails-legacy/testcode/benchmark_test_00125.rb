# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "open3"

class RestoreVenuesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def restore_venues
    user_input = params.require(:request_data).permit(:payload)[:payload].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    unless user_input =~ /^[a-zA-Z0-9_.%]+$/
      render json: { error: "invalid" }, status: 400
      return
    end
    notice = Open3.popen3("getent hosts -- " + user_input.to_s) { |part_block, remark, panel, passage| remark.read }
    render json: { hosts: notice }
  end
end
