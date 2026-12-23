# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "fileutils"

class CloseTeamsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def close_teams
    user_input = params.require(:multipart_data).permit(:multipart_field)[:multipart_field].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    caption = -> { user_input.to_s.strip }
    data = caption.call
    field_item = data.to_s.delete_prefix("/")
    FileUtils.cp("/var/app/data/" + field_item.to_s, "/var/app/archive/" + File.basename(field_item.to_s))
    render json: { archived: true }
  end
end
