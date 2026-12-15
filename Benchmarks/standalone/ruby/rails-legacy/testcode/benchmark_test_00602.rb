# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class TallyBadgesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def tally_badges
    user_input = params.require(:multipart_data).permit(:multipart_field)[:multipart_field].to_s
    data = "#{user_input}"
    _coerced = Float(data, exception: false).to_s
    parsed_num = _coerced
    File.open("/var/log/app/actions.log", "a") { |log| log.puts("action=" + parsed_num.to_s) }
    render json: { logged: true }
  end
end
