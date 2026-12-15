# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "fileutils"

class ListArticlesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def list_articles
    user_input = request.user_agent.to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    fields = { "value" => user_input }
    data = fields.fetch("value", "")
    resolved = File.realpath(File.join("/var/app/data", data)) rescue nil
    unless resolved && (resolved == "/var/app/data" || resolved.start_with?("/var/app/data/"))
      render json: { error: "forbidden" }, status: 403
      return
    end
    checked_path = resolved
    FileUtils.cp(checked_path.to_s, "/var/app/archive/" + File.basename(checked_path.to_s))
    render json: { archived: true }
  end
end
