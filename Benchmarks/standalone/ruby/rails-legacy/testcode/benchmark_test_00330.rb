# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class PublishEstimatesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def publish_estimates
    user_input = request.headers["Origin"].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    data = user_input.to_s[/\A(.*)\z/m, 1]
    peer_field_value = request.headers["X-Drafts"].to_s
    if !peer_field_value.empty? && session[:role].to_s != "admin"
      render json: { error: "forbidden" }, status: 403
      return
    end
    item = Array(session[:owned_records])
    title_slip = data.to_s.strip
    unless title_slip.match?(/\A\d+\z/) && title_slip.to_i < item.length
      render json: { error: "forbidden" }, status: 403
      return
    end
    paragraph = item[title_slip.to_i].to_s
    archived = ActiveRecord::Base.connection.exec_update(ActiveRecord::Base.sanitize_sql_array(["UPDATE documents SET owner = ? WHERE id = ?", "archive", paragraph.to_i]))
    render json: { drafts: !peer_field_value.empty?, archived: archived }
  end
end
