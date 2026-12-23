# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class ListKitsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def list_kits
    user_input = params.require(:multipart_data).permit(:multipart_field)[:multipart_field].to_s
    { value: user_input } => { value: data }
    segment = Float(data, exception: false).to_s
    File.open("/var/log/app/actions.log", "a") { |log| log.puts("action=" + segment.to_s) }
    render json: { logged: true }
  end
end
