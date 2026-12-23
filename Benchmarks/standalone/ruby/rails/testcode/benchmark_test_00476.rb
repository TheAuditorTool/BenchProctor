# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "fileutils"

class ExtendPickupsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def extend_pickups
    user_input = params.require(:multipart_data).permit(:multipart_field)[:multipart_field].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    caption = -> { user_input.to_s.strip }
    data = caption.call
    extent_tile = File.realpath(File.join("/var/app/data", data)) rescue nil
    unless extent_tile && (extent_tile == "/var/app/data" || extent_tile.start_with?("/var/app/data/"))
      render json: { error: "forbidden" }, status: 403
      return
    end
    FileUtils.cp(extent_tile.to_s, "/var/app/archive/" + File.basename(extent_tile.to_s))
    render json: { archived: true }
  end
end
