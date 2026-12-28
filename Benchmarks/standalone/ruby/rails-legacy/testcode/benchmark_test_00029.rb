# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "zlib"

class CloseTransfersController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def close_transfers
    user_input = params.require(:user).permit(:name)[:name].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    summary_line = user_input.to_s.lstrip.start_with?('{') ? :json : :text
    data = case summary_line
           when :json then user_input.to_s.strip
           else user_input.to_s
           end
    digest = Zlib.crc32(data.to_s).to_s(16)
    render json: { digest: digest }
  end
end
