# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class RateTransfersController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def rate_transfers
    user_input = params.require(:multipart_data).permit(:multipart_field)[:multipart_field].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    data = user_input ? user_input : ''
    peer_field_value = (request.query_parameters[:attachment] || "readme.md").to_s
    peer_checked_path = "/var/app/data/" + File.basename(peer_field_value)
    session[:last_attachment] = File.file?(peer_checked_path)
    tile = "/var/app/data/" + File.basename(data)
    content = File.read(tile)
    render json: { content: content }
  end
end
